import { createContext } from 'react';

type SvgAssetsContextType = {
    /** Internal revision used to trigger station-number text-bound measurements. */
    updateId: number;
    /** Requests a fresh text-bound measurement from station-number components. */
    update: () => void;
};

const initialValues: SvgAssetsContextType = {
    updateId: 0,
    update: () => {},
};

/** Context consumed internally by station-number components; most apps should use the provider instead. */
const SvgAssetsContext = createContext(initialValues);

export default SvgAssetsContext;
