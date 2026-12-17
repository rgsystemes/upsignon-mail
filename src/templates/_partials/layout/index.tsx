import { ReactNode } from 'react'
import { Body, Container, Head, Html, Tailwind } from 'react-email'
import { IntlProvider } from 'react-intl'

import { Locales } from '../../index.js'
import trads from '../footer/messages.json' with { type: 'json' }
import { Footer, Header } from '../index.js'
import tailwindConfig from './tailwind.config.js'

type TLayoutProps = {
  children: ReactNode
  messages: { [tradKey: string]: string }
  locale: Locales
  hideHeaderImage?: boolean
}
export const Layout = ({ children, messages, locale, hideHeaderImage }: TLayoutProps) => {
  const mergedMessages = {
    ...trads[locale],
    ...messages,
  }

  return (
    <Html lang={locale}>
      <Head />
      <IntlProvider messages={mergedMessages} locale={locale}>
        <Tailwind config={tailwindConfig}>
          <Body lang={locale} className="font-sans">
            <Container className="mt-4 bg-white">
              <Header hideImage={hideHeaderImage} />
              {children}
              <Footer />
            </Container>
          </Body>
        </Tailwind>
      </IntlProvider>
    </Html>
  )
}
