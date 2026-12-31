import { Locales } from '../../index.js';
type Args = object;
declare const Template: ({ locale }: Args & {
    locale: Locales;
}) => Promise<import("react").JSX.Element>;
export declare const templateConfig: {
    readonly Template: ({ locale }: Args & {
        locale: Locales;
    }) => Promise<import("react").JSX.Element>;
    readonly args: Args;
    readonly subject: (locale: Locales) => string;
};
export default Template;
