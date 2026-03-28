import { ref } from 'vue';
import { FS_MAP, DEFAULT_SETTINGS } from './navbar.js';
import { DPAPI } from "../services/CommonApi.js";

export function useSettings() {

    const theme = ref(DEFAULT_SETTINGS.theme || 'light');
    const navStyle = ref(DEFAULT_SETTINGS.navStyle || 'dark');
    const navMode = ref(DEFAULT_SETTINGS.navMode || 'side');
    const accent = ref(DEFAULT_SETTINGS.accent || 'blue');
    const fontSize = ref(DEFAULT_SETTINGS.fontSize || 'md');
    const reduceMotion = ref(false);
    const smViewMode = ref('grid');

    function setTheme(t) {
        if (t == "dark") {
            navStyle.value = "dark"
        }
        theme.value = t;
    }
    function setNavStyle(s) { navStyle.value = s; }
    function setNavMode(m) { navMode.value = m; }
    function setAccent(c) { accent.value = c; }
    function setFs(s) {
        fontSize.value = s;
        document.documentElement.style.fontSize = FS_MAP[s] || '13.5px';
        const root = document.getElementById('eos-root');
        if (root) root.style.setProperty('--app-fs', FS_MAP[s] || '13.5px');
    }

    async function saveAllSettings(empId) {

        const snap = {
            theme: theme.value,
            navStyle: navStyle.value,
            navMode: navMode.value,
            accent: accent.value,
            fontSize: fontSize.value,
            reduceMotion: reduceMotion.value,
            smViewMode: smViewMode.value
        };

        const jsonString = JSON.stringify(snap);

        try {
            const payload = {
                Emp_Id: "M00701",
                Settings_Data: jsonString
            };

            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MenuNavbar",
                process: "SaveSettings",
                payload: payload
            });
            // alert("Saved saved")
            // showToast("alert");
            // console.log(payload);
            // console.log(response);


        } catch (error) {
            console.error("Failed to save settings to DB:", error);
            throw error;
        }
    }


    async function initSettings(empId) {
        empId = "M00701";
        try {
            const payload = { Emp_Id: empId };

            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MenuNavbar",
                process: "GetSettings",
                payload: payload
            });
            // console.log(response);

            const savedSettings = response.Settings_Data;
            if (savedSettings && typeof savedSettings === 'object') {

                if (savedSettings.theme) setTheme(savedSettings.theme);
                if (savedSettings.navStyle) setNavStyle(savedSettings.navStyle);
                if (savedSettings.navMode) setNavMode(savedSettings.navMode);
                if (savedSettings.accent) setAccent(savedSettings.accent);
                if (savedSettings.fontSize) setFs(savedSettings.fontSize);
                if (savedSettings.reduceMotion !== undefined) reduceMotion.value = savedSettings.reduceMotion;
                if (savedSettings.smViewMode) smViewMode.value = savedSettings.smViewMode;

            } else {
                setFs(fontSize.value);
            }
        } catch (error) {
            console.error("Failed to load settings from DB:", error);
            setFs(fontSize.value);
        }
    }

    async function resetSettings(empId) {
        setTheme(DEFAULT_SETTINGS.theme);
        setNavStyle(DEFAULT_SETTINGS.navStyle);
        setNavMode(DEFAULT_SETTINGS.navMode);
        setAccent(DEFAULT_SETTINGS.accent);
        setFs(DEFAULT_SETTINGS.fontSize);
        reduceMotion.value = false;
        smViewMode.value = 'grid';
        await saveAllSettings(empId);
    }

    return {
        theme, navStyle, navMode, accent, fontSize, reduceMotion, smViewMode,
        setTheme, setNavStyle, setNavMode, setAccent, setFs,
        saveAllSettings, resetSettings, initSettings
    };
}