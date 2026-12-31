import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Body, Container, Head, Html, Tailwind } from 'react-email';
import { IntlProvider } from 'react-intl';
import trads from '../footer/messages.json' with { type: 'json' };
import { Footer, Header } from '../index.js';
import tailwindConfig from './tailwind.config.js';
export const Layout = ({ children, messages, locale, hideHeaderImage }) => {
    const mergedMessages = {
        ...trads[locale],
        ...messages,
    };
    return (_jsxs(Html, { lang: locale, children: [_jsx(Head, {}), _jsx(IntlProvider, { messages: mergedMessages, locale: locale, children: _jsx(Tailwind, { config: tailwindConfig, children: _jsx(Body, { lang: locale, className: "font-sans", children: _jsxs(Container, { className: "mt-4 bg-white", children: [_jsx(Header, { hideImage: hideHeaderImage }), children, _jsx(Footer, {})] }) }) }) })] }));
};
