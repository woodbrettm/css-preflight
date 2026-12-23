#!/usr/bin/env bash
#
# Not all the files required for `pnpm pack` in package/
# are present when the command runs. This script
# includes utilities to work with those files.
#
# Usage:
#   ./scripts/metafiles.sh <copy|delete>
#
# Arguments:
#   copy   - Copy required files from repo into package/
#   delete - Delete the copied files from package/

set -euo pipefail

# Filenames
readme="README.md"
license="LICENSE"
license_tw="LICENSE_TAILWIND"

# Args
action="${1:-}"

# Directories
script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
root_dir="$(cd -- "${script_dir}/.." && pwd -P)"
package_dir="${root_dir}/package"

# action="copy"
copy_meta() {
  printf "[start] Running %s copy_meta\n" "${BASH_SOURCE[0]}"
  printf "[info] Files: %s, %s, %s\n" "${readme}" "${license}" "${license_tw}"
  printf "[info] Copying to %s\n" "${package_dir}"

  cp -- "${root_dir}/${readme}" "${package_dir}/${readme}"
  cp -- "${root_dir}/${license}" "${package_dir}/${license}"
  cp -- "${root_dir}/${license_tw}" "${package_dir}/${license_tw}"

  printf "[success] Files copied\n"
}

# action="delete"
delete_meta() {
  printf "[start] Running %s delete_meta\n" "${BASH_SOURCE[0]}"
  printf "[info] Files: %s, %s, %s\n" "${readme}" "${license}" "${license_tw}"
  printf "[info] Deleting from %s\n" "${package_dir}"

  rm -f -- \
    "${package_dir}/${readme}" \
    "${package_dir}/${license}" \
    "${package_dir}/${license_tw}"

  printf "[success] Files deleted\n"
}

case "$action" in
  copy)
    copy_meta
    ;;
  delete)
    delete_meta
    ;;
  *)
    printf '[error] Expected action "copy" or "delete", got "%s"\n' "$action" >&2
    exit 1
    ;;
esac
