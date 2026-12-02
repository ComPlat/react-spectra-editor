import * as d3 from 'd3';

export interface ZoomMainLike {
  svg: {
    call: (...args: any[]) => any;
    selectAll: (selector: string) => {
      call: (...args: any[]) => any;
    };
    on: (typenames: string, listener: (event: any) => void) => any;
  };
  zoom: {
    transform: (...args: any[]) => any;
    on: (typenames: string, listener: (event: any) => void) => any;
  };
  brush: {
    move: (...args: any[]) => any;
  };
}

const resetZoom = (main: ZoomMainLike): void => {
  main.svg.call(main.zoom.transform, d3.zoomIdentity);
  main.svg.selectAll('.brush').call(main.brush.move, null);
};

const MountZoom = (
  main: ZoomMainLike,
  zoomed: (event: any, target: ZoomMainLike) => void,
): void => {
  const zoomedCb = (event: any): void => zoomed(event, main);
  const resetZoomCb = (event: Event): void => {
    event.stopPropagation();
    event.preventDefault();
    resetZoom(main);
  };

  main.zoom.on('zoom', zoomedCb);
  main.svg.call(main.zoom)
    .on('contextmenu.zoom', resetZoomCb);
};

export default MountZoom;
