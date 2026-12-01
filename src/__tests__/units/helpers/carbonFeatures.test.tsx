import { carbonFeatures } from '../../../helpers/carbonFeatures';

describe('carbonFeatures', () => {
  it('returns all peaksEdit unchanged when stack is empty', () => {
    const peaksEdit = [
      { x: 10.2, y: 1.5 },
      { x: 25.4, y: 2.0 },
    ];
    const multiplicitySt = {
      selectedIdx: 0,
      multiplicities: [
        { shift: 0, stack: [] },
      ],
    };

    expect(carbonFeatures(peaksEdit, multiplicitySt)).toEqual(peaksEdit);
    expect(carbonFeatures([], multiplicitySt)).toEqual([]);
  });

  it('replaces nearest peaks in peaksEdit with multiplet centers while preserving unmatched peaks', () => {
    const peaksEdit = [
      { x: 10.02, y: 0.9 },
      { x: 10.98, y: 1.0 },
      { x: 20.0, y: 2.5 },
      { x: 30.0, y: 0.7 },
      { x: 31.2, y: 1.4 },
      { x: 33.0, y: 0.8 },
      { x: 40.0, y: 1.1 },
      { x: 41.0, y: 1.2 },
      { x: 44.0, y: 1.3 },
      { x: 55.5, y: 3.1 },
    ];

    const multiplicitySt = {
      selectedIdx: 0,
      multiplicities: [
        {
          shift: 0.5,
          stack: [
            // Doublet (even count -> average x minus shift: (10 + 11) / 2 - 0.5 = 10.0)
            {
              mpyType: 'd',
              peaks: [{ x: 10.0, y: 0.9 }, { x: 11.0, y: 1.0 }],
            },
            // Triplet (odd count, non-'m' -> median x minus shift: 31.2 - 0.5 = 30.7)
            {
              mpyType: 't',
              peaks: [{ x: 33.0, y: 0.8 }, { x: 30.0, y: 0.7 }, { x: 31.2, y: 1.4 }],
            },
            // Multiplet 'm' (odd count, mpyType 'm' -> average x minus shift)
            {
              mpyType: 'm',
              peaks: [{ x: 40.0, y: 1.1 }, { x: 41.0, y: 1.2 }, { x: 44.0, y: 1.3 }],
            },
          ],
        },
      ],
    };

    const result = carbonFeatures(peaksEdit, multiplicitySt);

    expect(result).toEqual([
      { x: 10.0, y: 0 },
      { x: 30.7, y: 0 },
      { x: (40 + 41 + 44) / 3 - 0.5, y: 0 },
      { x: 20.0, y: 2.5 },
      { x: 55.5, y: 3.1 },
    ]);
  });

  it('respects multiplicitySt.selectedIdx across multiple curves', () => {
    const peaksEdit = [
      { x: 12.0, y: 1.0 },
      { x: 14.0, y: 1.0 },
      { x: 22.0, y: 2.0 },
      { x: 24.0, y: 2.0 },
    ];
    const multiplicities = [
      {
        shift: 0,
        stack: [
          { mpyType: 'd', peaks: [{ x: 12.0, y: 1.0 }, { x: 14.0, y: 1.0 }] },
        ],
      },
      {
        shift: 1.0,
        stack: [
          { mpyType: 'd', peaks: [{ x: 22.0, y: 2.0 }, { x: 24.0, y: 2.0 }] },
        ],
      },
    ];

    expect(carbonFeatures(peaksEdit, { selectedIdx: 0, multiplicities })).toEqual([
      { x: 13.0, y: 0 },
      { x: 22.0, y: 2.0 },
      { x: 24.0, y: 2.0 },
    ]);

    expect(carbonFeatures(peaksEdit, { selectedIdx: 1, multiplicities })).toEqual([
      { x: 22.0, y: 0 },
      { x: 12.0, y: 1.0 },
      { x: 14.0, y: 1.0 },
    ]);
  });
});
