/* SPDX-License-Identifier: GPL-2.0-or-later */
import GLib from 'gi://GLib';

export const APP_ICONS_KEY = 'tray-app-icons';
export const APP_ICONS_TYPE = 'a{s(ssb)}';
export const APP_ICON_VARIANTS_KEY = 'tray-app-icon-variants';
export const APP_ICON_VARIANTS_TYPE = 'a{s(sa{ss})}';
export const MONOCHROME_KEY = 'monochrome-icons';

export const TRAY_APPS_PATH = '/org/gnome/Shell/Extensions/BackgroundAppsTray';
export const TRAY_APPS_TYPE = 'a(ss)';
export const TRAY_ICON_STATES_TYPE = 'a{ss}';
export const TRAY_APPS_XML = `<node>
  <interface name="org.gnome.Shell.Extensions.BackgroundAppsTray">
    <property name="Applications" type="${TRAY_APPS_TYPE}" access="read"/>
    <property name="IconStates" type="${TRAY_ICON_STATES_TYPE}" access="read"/>
  </interface>
</node>`;

export function pixmapIdentity(pixmap) {
    if (!pixmap.n_children())
        return '';

    const hash = GLib.compute_checksum_for_bytes(GLib.ChecksumType.SHA256, pixmap.get_data_as_bytes());
    return `pixmap:${hash}`;
}

export function trayIconState(base, overlay, attention) {
    return base || overlay ? JSON.stringify([attention, base, overlay]) : '';
}
