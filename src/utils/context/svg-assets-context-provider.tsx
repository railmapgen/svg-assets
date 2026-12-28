import { type PropsWithChildren, useState } from 'react';
import SvgAssetsContext from './svg-assets-context';

/**
 * Provides the SVG-assets context to descendants.
 * Use `update()` from {@link SvgAssetsContext} when fonts or layout inputs change
 * and station-number text bounds need to be measured again.
 */
export default function SvgAssetsContextProvider({ children }: PropsWithChildren) {
    const [updateId, setUpdateId] = useState(Math.random());
    return (
        <SvgAssetsContext.Provider value={{ updateId, update: () => setUpdateId(Math.random()) }}>
            {children}
        </SvgAssetsContext.Provider>
    );
}
