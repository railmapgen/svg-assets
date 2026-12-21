import type { InterchangeStation2024Props } from './interchange-station-2024';

const line2 = '#00629B';
const line3 = '#ECA154';
const line7 = '#97D700';
const line8 = '#008C95';
const line11 = '#ffb00a';
const line18 = '#0047BA';
const line22 = '#CD5228';
const gfLine = '#C4D600';
const fsLine2 = '#F5333F';
const tnh1 = '#5EB3E4';

const GZSouth: InterchangeStation2024Props['stations'] = [
    { strokeColour: line2, lineNum: '2', stnNum: '01' },
    { strokeColour: line22, lineNum: '22', stnNum: '03' },
    { style: 'fmetro', strokeColour: fsLine2, lineNum: 'F2', stnNum: '27' },
    { strokeColour: line7, lineNum: '7', stnNum: '01' },
];

export const stationOptions: Record<string, InterchangeStation2024Props['stations']> = {
    'GZ South': GZSouth,
    Yangang: [
        { strokeColour: line11, lineNum: '11', stnNum: '25' },
        { strokeColour: gfLine, lineNum: 'GF', stnNum: '22' },
    ],
    Linyuexi: [
        { style: 'fmetro', strokeColour: fsLine2, lineNum: 'F2', stnNum: '25' },
        { style: 'fmetro', strokeColour: tnh1, lineNum: 'TNH1', stnNum: '14' },
    ],
    'Panyu Square': [
        { strokeColour: line3, lineNum: '3', stnNum: '01' },
        { strokeColour: line22, lineNum: '22', stnNum: '01' },
        { strokeColour: line18, lineNum: '18', stnNum: '03' },
    ],
    Pazhou: [
        { strokeColour: line8, lineNum: '8', stnNum: '27' },
        { strokeColour: line11, lineNum: '11', stnNum: '02' },
    ],
    test1: [...GZSouth, ...GZSouth],
    test2: [...GZSouth, ...GZSouth, GZSouth[0]],
};
