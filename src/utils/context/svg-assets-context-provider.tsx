import { type PropsWithChildren, useState } from 'react';
import SvgAssetsContext from './svg-assets-context';

export default function SvgAssetsContextProvider({ children }: PropsWithChildren) {
    const [updateId, setUpdateId] = useState(Math.random());
    return (
        <SvgAssetsContext.Provider value={{ updateId, update: () => setUpdateId(Math.random()) }}>
            {children}
        </SvgAssetsContext.Provider>
    );
}
