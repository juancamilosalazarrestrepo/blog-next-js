import Document, { Html, Head, Main, NextScript, DocumentContext, DocumentInitialProps } from "next/document";
import { isDarkReady, themeInitScript } from "../../lib/theme";

type Props = DocumentInitialProps & { darkReady: boolean };

// Se inserta a mano (y no con next/script) porque AdSense no admite el atributo data-nscript.
const adsenseLoader = `addEventListener("load",function(){var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5744760052528355";document.head.appendChild(s)})`;

export default class MyDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext): Promise<Props> {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps, darkReady: isDarkReady(ctx.pathname) };
  }

  render() {
    return (
      // Sin lang fijo: Next usa el locale activo, así /en/... declara lang="en".
      <Html data-dark-ready={this.props.darkReady ? "true" : undefined}>
        <Head>
          {/* Google AdSense: la meta verifica la propiedad; el script se pide cuando la página ya cargó. */}
          <meta name="google-adsense-account" content="ca-pub-5744760052528355" />
          <script dangerouslySetInnerHTML={{ __html: adsenseLoader }} />
          <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
