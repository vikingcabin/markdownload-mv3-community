#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""为 MarkDownload（社区 MV3 版）打出两个「固定语言」安装包。

同一份源码，产出两个 zip：每个包内部只保留一种语言的 _locales 目录，
manifest 的 default_locale 也固定为该语言，界面语言不随浏览器界面语言变化。

产出（仓库根目录 dist/，已在 .gitignore 中，不进仓库）：
  dist/markdownload_-_markdown_web_clipper-3.5.0-zh_CN.zip
  dist/markdownload_-_markdown_web_clipper-3.5.0-en.zip

用法：
  python3 build_packages.py            # 构建两个包
  python3 build_packages.py --clean    # 只清理中间构建树与 dist 下的同类包

只依赖 python3 标准库，Windows / macOS / Linux 均可直接运行，无需 bat 启动器。
脚本可重复执行（幂等）：每次都会重建构建树，zip 内文件按固定顺序与固定时间戳写入，
因此在同一份源码上重复执行得到相同的 sha256。
"""

import argparse
import hashlib
import json
import os
import shutil
import sys
import zipfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
SOURCE_DIR_NAME = "markdownload_-_markdown_web_clipper-3.4.0"
SOURCE_DIR = REPO_ROOT / SOURCE_DIR_NAME
DIST_DIR = REPO_ROOT / "dist"
BUILD_DIR = DIST_DIR / "_build"

PACKAGE_VERSION = "3.5.0"
PACKAGE_BASE_NAME = "markdownload_-_markdown_web_clipper-" + PACKAGE_VERSION

# 每个语言包的 manifest 覆盖项
LANG_VARIANTS = {
    "zh_CN": {
        "default_locale": "zh_CN",
        "name": "MarkDownload 网页剪藏（社区 MV3 中文版）",
        "version_name": PACKAGE_VERSION + "-community-zh",
    },
    "en": {
        "default_locale": "en",
        "name": "MarkDownload - Markdown Web Clipper (Community MV3)",
        "version_name": PACKAGE_VERSION + "-community",
    },
}

# 打包时排除的内容
EXCLUDED_DIR_NAMES = {"node_modules", "__pycache__"}
EXCLUDED_FILE_NAMES = {".DS_Store", "Thumbs.db"}
EXCLUDED_SUFFIXES = {".log"}

# 固定时间戳，保证重复构建的 zip 字节一致
FIXED_DATE_TIME = (2026, 12, 31, 0, 0, 0)


def is_excluded(rel_path):
    parts = rel_path.parts
    if any(part in EXCLUDED_DIR_NAMES for part in parts):
        return True
    name = rel_path.name
    if name in EXCLUDED_FILE_NAMES:
        return True
    if rel_path.suffix.lower() in EXCLUDED_SUFFIXES:
        return True
    return False


def copy_source_tree(dest):
    """把源码目录复制到构建树，跳过排除项。"""
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    for root, dirs, files in os.walk(SOURCE_DIR):
        root_path = Path(root)
        rel_root = root_path.relative_to(SOURCE_DIR)
        dirs[:] = sorted(d for d in dirs if d not in EXCLUDED_DIR_NAMES)
        for name in sorted(files):
            src = root_path / name
            rel = rel_root / name
            if is_excluded(rel):
                continue
            target = dest / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, target)


def rewrite_manifest(tree, lang):
    """改写构建树里的 manifest.json 并只保留目标语言目录。"""
    manifest_path = tree / "manifest.json"
    with manifest_path.open(encoding="utf-8") as f:
        manifest = json.load(f)

    variant = LANG_VARIANTS[lang]
    manifest["version"] = PACKAGE_VERSION
    manifest["default_locale"] = variant["default_locale"]
    manifest["name"] = variant["name"]
    manifest["version_name"] = variant["version_name"]

    with manifest_path.open("w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write("\n")

    locales_dir = tree / "_locales"
    if not locales_dir.is_dir():
        raise SystemExit("源码缺少 _locales 目录：%s" % locales_dir)
    for child in sorted(locales_dir.iterdir()):
        if child.is_dir() and child.name == lang:
            continue
        if child.is_dir():
            shutil.rmtree(child)
        else:
            child.unlink()
    if not (locales_dir / lang / "messages.json").is_file():
        raise SystemExit("缺少 _locales/%s/messages.json" % lang)


def make_zip(tree, zip_path, top_name):
    """把构建树打成 zip，顶层目录名与 zip 同名（解压后可直接加载）。"""
    if zip_path.exists():
        zip_path.unlink()
    files = []
    for root, dirs, names in os.walk(tree):
        dirs.sort()
        for name in sorted(names):
            full = Path(root) / name
            rel = full.relative_to(tree)
            if is_excluded(rel):
                continue
            files.append((full, rel))
    files.sort(key=lambda item: item[1].as_posix())

    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for full, rel in files:
            arcname = (Path(top_name) / rel).as_posix()
            info = zipfile.ZipInfo(arcname, date_time=FIXED_DATE_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, full.read_bytes())
    return len(files)


def sha256_of(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def human_size(num):
    for unit in ("B", "KB", "MB", "GB"):
        if num < 1024 or unit == "GB":
            return "%.1f %s" % (num, unit) if unit != "B" else "%d B" % num
        num /= 1024.0


def clean():
    if BUILD_DIR.exists():
        shutil.rmtree(BUILD_DIR)
        print("已清理构建树目录: %s" % BUILD_DIR)
    for pattern in ("%s-*.zip" % PACKAGE_BASE_NAME,):
        for old in sorted(DIST_DIR.glob(pattern)):
            old.unlink()
            print("已删除旧包: %s" % old.name)


def main():
    parser = argparse.ArgumentParser(description="打包两个固定语言的扩展安装包")
    parser.add_argument("--clean", action="store_true", help="只清理中间构建树与旧包，不重新构建")
    args = parser.parse_args()

    if not SOURCE_DIR.is_dir():
        raise SystemExit("找不到源码目录: %s" % SOURCE_DIR)

    DIST_DIR.mkdir(parents=True, exist_ok=True)
    clean()
    if args.clean:
        return 0

    results = []
    for lang in ("zh_CN", "en"):
        top_name = "%s-%s" % (PACKAGE_BASE_NAME, lang)
        tree = BUILD_DIR / top_name
        copy_source_tree(tree)
        rewrite_manifest(tree, lang)
        zip_path = DIST_DIR / (top_name + ".zip")
        count = make_zip(tree, zip_path, top_name)
        results.append((zip_path, count, zip_path.stat().st_size, sha256_of(zip_path)))

    shutil.rmtree(BUILD_DIR, ignore_errors=True)

    print("=" * 68)
    for zip_path, count, size, digest in results:
        print("文件: %s" % zip_path)
        print("  条目数: %d" % count)
        print("  大小:   %d 字节 (%s)" % (size, human_size(size)))
        print("  sha256: %s" % digest)
    print("=" * 68)
    print("dist/ 已在 .gitignore 中，不会进入仓库。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
