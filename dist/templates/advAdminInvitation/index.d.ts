import { Locales } from '../index.js';
type Args = {
    consoleLink: string;
    expirationDate: Date;
};
declare const Template: ({ consoleLink, expirationDate, locale, ianaTimezone, }: Args & {
    locale: Locales;
    ianaTimezone?: string;
}) => import("react").JSX.Element;
export declare const templateConfig: {
    readonly Template: ({ consoleLink, expirationDate, locale, ianaTimezone, }: Args & {
        locale: Locales;
        ianaTimezone?: string;
    }) => import("react").JSX.Element;
    readonly args: Args;
    readonly subject: (locale: Locales) => string;
};
export default Template;
