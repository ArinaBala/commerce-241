import type ITheme from "../../features/theme/model/ITheme";
import typographyOnest from "./TypographyOnest";

const themeLight: ITheme = {
    colorScheme: {
        primary: "#4B6B52",
        onPrimary: "#FFFFFF",
        primaryContainer: "#CEEBD2",
        onPrimaryContainer: "#082112",
        primaryFixed: "#CEEBD2",
        primaryFixedDim: "#B2CFB7",
        onPrimaryFixed: "#082112",

        secondary: "#57534E",
        onSecondary: "#FFFFFF",
        secondaryContainer: "#E2DDD6",
        onSecondaryContainer: "#1C1917",

        tertiary: "#48636E",
        onTertiary: "#FFFFFF",

        surface: "#F7F6F3",
        surfaceDim: "#E6E3DC",
        surfaceContainerHigh: "#ECEAE4",
        onSurface: "#231F1D",

        error: "#A8323A",
        onError: "#FFFFFF",
        errorContainer: "#FFDAD9",
        onErrorContainer: "#410006",
    },

   typography: typographyOnest,
};

export default themeLight;

