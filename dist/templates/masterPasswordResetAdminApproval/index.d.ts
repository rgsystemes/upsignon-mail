import { Locales } from '../index.js';
type Args = {
    emailUser: string;
};
declare const Template: ({ emailUser, locale, }: Args & {
    locale: Locales;
}) => import("react").JSX.Element;
export declare const templateConfig: {
    readonly Template: ({ emailUser, locale, }: Args & {
        locale: Locales;
    }) => import("react").JSX.Element;
    readonly args: Args;
    readonly subject: (locale: Locales) => string;
};
export default Template;
