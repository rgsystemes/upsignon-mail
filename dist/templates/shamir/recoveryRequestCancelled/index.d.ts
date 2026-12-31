import { Locales } from '../../index.js';
type Args = {
    vaultEmail: string;
};
declare const Template: ({ vaultEmail, locale, }: Args & {
    locale: Locales;
}) => Promise<import("react").JSX.Element>;
export declare const templateConfig: {
    readonly Template: ({ vaultEmail, locale, }: Args & {
        locale: Locales;
    }) => Promise<import("react").JSX.Element>;
    readonly args: Args;
    readonly subject: (locale: Locales) => string;
};
export default Template;
