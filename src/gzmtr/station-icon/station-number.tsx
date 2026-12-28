import { forwardRef } from 'react';
import GenericStationNumber, { type GenericStationNumberProps } from './generic-station-number';
import StationIcon from './station-icon';

/** Props accepted by {@link StationNumber}, excluding its internally selected icon. */
type StationNumberProps = Omit<GenericStationNumberProps, 'Icon'>;

/** Renders a GZMTR station badge with optional line and station numbers. Accepts SVG `<g>` props and a ref to the outer group. */
export default forwardRef<SVGGElement, StationNumberProps>(function StationNumber(props, ref) {
    return <GenericStationNumber Icon={StationIcon} {...props} ref={ref} />;
});
