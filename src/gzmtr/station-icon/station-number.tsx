import { forwardRef } from 'react';
import GenericStationNumber, { type GenericStationNumberProps } from './generic-station-number';
import StationIcon from './station-icon';

type StationNumberProps = Omit<GenericStationNumberProps, 'Icon'>;

export default forwardRef<SVGGElement, StationNumberProps>(function StationNumber(props, ref) {
    return <GenericStationNumber Icon={StationIcon} {...props} ref={ref} />;
});
