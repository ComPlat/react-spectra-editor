import { vi } from 'vitest';
import * as d3 from 'd3';
import MountZoom from '../../../helpers/zoom';

describe('MountZoom', () => {
  const createMockMain = () => {
    const brushSelection = { call: vi.fn() };
    const svg = {
      call: vi.fn(),
      on: vi.fn(),
      selectAll: vi.fn(() => brushSelection),
    };
    svg.call.mockReturnValue(svg);
    svg.on.mockReturnValue(svg);

    const main = {
      zoom: {
        on: vi.fn(),
        transform: vi.fn(),
      },
      svg,
      brush: {
        move: vi.fn(),
      },
    };

    return { main, brushSelection };
  };

  it('registers zoom listener on main.zoom forwarding (event, main) to zoomed', () => {
    const { main } = createMockMain();
    const zoomed = vi.fn();

    MountZoom(main, zoomed);

    expect(main.zoom.on).toHaveBeenCalledTimes(1);
    expect(main.zoom.on).toHaveBeenCalledWith('zoom', expect.any(Function));

    const zoomCallback = main.zoom.on.mock.calls[0][1];
    const mockEvent = { transform: { k: 2, x: 10, y: 20 } };
    zoomCallback(mockEvent);

    expect(zoomed).toHaveBeenCalledTimes(1);
    expect(zoomed).toHaveBeenCalledWith(mockEvent, main);
  });

  it('mounts main.zoom on main.svg and handles contextmenu.zoom by resetting zoom and clearing brush', () => {
    const { main, brushSelection } = createMockMain();
    const zoomed = vi.fn();

    MountZoom(main, zoomed);

    expect(main.svg.call).toHaveBeenCalledWith(main.zoom);
    expect(main.svg.on).toHaveBeenCalledTimes(1);
    expect(main.svg.on).toHaveBeenCalledWith('contextmenu.zoom', expect.any(Function));

    const contextMenuCallback = main.svg.on.mock.calls[0][1];
    const contextEvent = {
      stopPropagation: vi.fn(),
      preventDefault: vi.fn(),
    };
    contextMenuCallback(contextEvent);

    expect(contextEvent.stopPropagation).toHaveBeenCalledTimes(1);
    expect(contextEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(main.svg.call).toHaveBeenCalledWith(main.zoom.transform, d3.zoomIdentity);
    expect(main.svg.selectAll).toHaveBeenCalledWith('.brush');
    expect(brushSelection.call).toHaveBeenCalledWith(main.brush.move, null);
  });
});
