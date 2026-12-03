#!/usr/bin/env python3
"""Convert local images and create named width-limited variants.

Examples (run from the repository root):
    python script/img_process.py -i public/papers --preset paper
    python script/img_process.py -i public/background --preset background
    python script/img_process.py -i public/avatar/my-66.png --preset avatar
    python script/img_process.py -i figure.png -o converted --widths 320 640
    python script/img_process.py -i public/papers --dry-run

Directory input scans PNG/JPG/JPEG only, without recursion. Output defaults to
that directory (or the input file's directory): name.webp, name-w320.webp,
name-w640.webp. The -wN suffix is a WIDTH LIMIT; small images are not enlarged.
Presets: paper = widths 320/640, quality 80; background = 640/1280/1920, quality
80; avatar = 160/320, quality 80. --widths and --quality override preset defaults.
Existing WebP/BMP/TIFF files can be passed explicitly. A source file is never
overwritten in place, even when its format matches the requested output format.
"""

import argparse
import os
from pathlib import Path
import re
import sys
import tempfile

from PIL import Image, ImageOps


SOURCE_FORMATS = {'.png', '.jpg', '.jpeg'}
SUPPORTED_INPUT_FORMATS = SOURCE_FORMATS | {'.bmp', '.tiff', '.tif', '.webp'}
OUTPUT_FORMATS = {'webp', 'jpeg', 'png'}
PRESETS = {
    'paper': {'widths': (320, 640), 'quality': 80},
    'background': {'widths': (320, 640, 1280, 1920), 'quality': 80},
    'avatar': {'widths': (160, 320), 'quality': 80},
}
DEFAULT_WIDTHS = PRESETS['paper']['widths']


def get_output_format(img_path, target_format):
    """Keep the existing extension helper available to Python callers."""
    return '.jpg' if target_format == 'jpeg' else f'.{target_format}'


def output_images(output_path, widths):
    """Return the base image and each requested width-limit filename."""
    output_path = Path(output_path)
    return [(None, output_path)] + [
        (width, output_path.with_name(f'{output_path.stem}-w{width}{output_path.suffix}'))
        for width in widths
    ]


def path_key(filename):
    """Detect collisions consistently on Windows and case-sensitive CI hosts."""
    return str(Path(filename).resolve()).casefold()


def save_image(image, output_path, quality, target_format):
    """Replace a finished output atomically, keeping an old file on save failure."""
    options = {'quality': quality}
    if target_format == 'webp':
        options.update(method=6, lossless=False)
    elif target_format == 'png':
        options = {'optimize': True}

    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(
            dir=output_path.parent, prefix='.img-', suffix=output_path.suffix, delete=False
        ) as stream:
            temporary = Path(stream.name)
            image.save(stream, target_format.upper(), **options)
        os.replace(temporary, output_path)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def process_image(input_path, output_path, quality, max_dimension=None,
                  target_format='webp', widths=DEFAULT_WIDTHS):
    """Decode a source once and write its base image and width-limited variants."""
    input_path = Path(input_path)
    try:
        with Image.open(input_path) as opened:
            image = ImageOps.exif_transpose(opened)
            has_alpha = 'A' in image.getbands() or 'transparency' in image.info
            if target_format == 'jpeg' and has_alpha:
                rgba = image.convert('RGBA')
                image = Image.new('RGB', rgba.size, 'white')
                image.paste(rgba, mask=rgba.getchannel('A'))
            else:
                image = image.convert('RGBA' if has_alpha else 'RGB')

            for width, destination in output_images(output_path, widths):
                if path_key(destination) == path_key(input_path):
                    print(f'  Keep original: {destination.name}')
                    continue
                scale = 1.0
                if max_dimension is not None:
                    scale = min(scale, max_dimension / max(image.size))
                if width is not None:
                    scale = min(scale, width / image.width)
                size = tuple(max(1, round(dimension * scale)) for dimension in image.size)
                result = image if size == image.size else image.resize(size, Image.Resampling.LANCZOS)
                save_image(result, destination, quality, target_format)
                print(f'  {destination.name}: {result.width}x{result.height}, '
                      f'{destination.stat().st_size / 1024:.1f} KiB')
    except Exception as error:
        print(f'Error processing {input_path.name}: {error}')
        return False
    return True


def main(input_path, output_path=None, quality=None, resize=None, format='webp',
         dry_run=False, widths=None, preset='paper'):
    """Convert one file or a flat directory, returning a shell-compatible status."""
    if preset not in PRESETS:
        print(f'Error: Unsupported preset: {preset}')
        return 1
    profile = PRESETS[preset]
    quality = profile['quality'] if quality is None else quality
    widths = profile['widths'] if widths is None else widths
    if not 0 <= quality <= 100:
        print('Error: Quality must be between 0 and 100')
        return 1
    if resize is not None and resize <= 0:
        print('Error: Resize must be a positive number')
        return 1
    if not widths or any(not isinstance(width, int) or width <= 0 for width in widths):
        print('Error: Widths must be positive integers')
        return 1
    if format not in OUTPUT_FORMATS:
        print(f'Error: Unsupported output format: {format}')
        return 1
    widths = tuple(sorted(set(widths)))

    input_path = Path(input_path)
    if not input_path.exists():
        print(f'Error: Input does not exist: {input_path}')
        return 1
    if input_path.is_dir():
        image_files = sorted(
            (image for image in input_path.iterdir()
             if image.is_file() and image.suffix.lower() in SOURCE_FORMATS
             and not re.search(r'-w\d+$', image.stem, re.IGNORECASE)),
            key=lambda image: image.name.casefold(),
        )
        default_output = input_path
    elif input_path.is_file() and input_path.suffix.lower() in SUPPORTED_INPUT_FORMATS:
        image_files = [input_path]
        default_output = input_path.parent
    else:
        print(f'Error: Unsupported input: {input_path}')
        return 1

    if not image_files:
        print(f'No PNG/JPG/JPEG source images found in: {input_path}')
        return 0
    output_dir = Path(output_path) if output_path is not None else default_output
    if output_dir.exists() and not output_dir.is_dir():
        print(f'Error: Output is not a directory: {output_dir}')
        return 1
    plans = [
        (image, output_dir / (image.stem + get_output_format(image, format)))
        for image in image_files
    ]

    # Validate all target names before writing anything. Two sources with the
    # same stem must not silently overwrite each other's generated images.
    inputs = {path_key(image) for image in image_files}
    owners = {}
    for image, base in plans:
        for _, destination in output_images(base, widths):
            target = path_key(destination)
            if target == path_key(image):
                continue
            other_source = (
                destination.exists()
                and destination.suffix.lower() in SUPPORTED_INPUT_FORMATS - {'.webp'}
                and path_key(destination.parent) == path_key(image.parent)
            )
            if target in inputs or other_source or (target in owners and owners[target] != image):
                print(f'Error: Output name conflict: {destination.name}. '
                      'Rename sources or process them into different directories.')
                return 1
            owners[target] = image

    print(f'Input: {input_path}\nOutput: {output_dir}\nPreset: {preset}\nFormat: {format}\n'
          f'Quality: {quality}\nWidth limits: {", ".join(map(str, widths))}')
    if dry_run:
        print('Dry run: no files will be written')
        for image, base in plans:
            for _, destination in output_images(base, widths):
                action = 'keep original' if path_key(image) == path_key(destination) else 'generate'
                print(f'  {image.name} -> {destination} ({action})')
        return 0

    success_count = 0
    for image, base in plans:
        if process_image(image, base, quality, resize, format, widths):
            success_count += 1
    print(f'Completed: {success_count}/{len(plans)} sources processed')
    return 0 if success_count == len(plans) else 1


def parse_args():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument('-i', '--input', dest='input_path', required=True,
                        help='A PNG/JPG/JPEG directory, or one supported image file')
    parser.add_argument('-o', '--output', dest='output_path',
                        help='Output directory; defaults to the source directory')
    parser.add_argument('--preset', choices=sorted(PRESETS), default='paper',
                        help='Default widths and quality: paper (default), background, or avatar')
    parser.add_argument('-q', '--quality', type=int,
                        help='Quality, 0-100; overrides preset quality')
    parser.add_argument('-r', '--resize', type=int, help='Optional maximum dimension for all outputs')
    parser.add_argument('-f', '--format', type=str.lower, choices=sorted(OUTPUT_FORMATS),
                        default='webp', help='Output format (default: webp)')
    parser.add_argument('--widths', type=int, nargs='+',
                        help='Override preset width limits; smaller images are not enlarged')
    parser.add_argument('--dry-run', action='store_true', help='Print planned outputs without writing')
    return parser.parse_args()


if __name__ == '__main__':
    sys.exit(main(**vars(parse_args())))
