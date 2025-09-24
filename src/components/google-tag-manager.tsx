
'use client';

import Script from 'next/script';
import type { GtmConfig } from '@/lib/types';

export function GoogleTagManager({ gtmConfig, part }: { gtmConfig: GtmConfig, part: 'head' | 'body' }) {
    if (!gtmConfig.enabled) {
        return null;
    }

    if (part === 'head' && gtmConfig.headScript) {
        return <Script id="gtm-head" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: gtmConfig.headScript }} />;
    }

    if (part === 'body' && gtmConfig.bodyScript) {
        const noScript = () => {
            return {
                __html: gtmConfig.bodyScript || ''
            };
        };
        return <noscript dangerouslySetInnerHTML={noScript()} />;
    }

    return null;
}
