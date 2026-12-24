import type ITheme from "../../features/theme/model/ITheme";
import typographyOnest from "./TypographyOnest";

const themeDark: ITheme = {
    colorScheme: {
        primary: "#9CC2A4",
        onPrimary: "#18281C",
        primaryContainer: "#34523B",
        onPrimaryContainer: "#CEEBD2",
        primaryFixed: "#CEEBD2",
        primaryFixedDim: "#B2CFB7",
        onPrimaryFixed: "#082112",

        secondary: "#BEB9B2",
        onSecondary: "#292623",
        secondaryContainer: "#403C38",
        onSecondaryContainer: "#E7E2DC",

        tertiary: "#97BCC9",
        onTertiary: "#162A32",

        surface: "#181615",
        surfaceDim: "#24211F",
        surfaceContainerHigh: "#302C29",
        onSurface: "#EFEDE8",

        error: "#F28B92",
        onError: "#491116",
        errorContainer: "#731E26",
        onErrorContainer: "#FFDAD9",
    },

    typography: typographyOnest,

};

export default themeDark;
