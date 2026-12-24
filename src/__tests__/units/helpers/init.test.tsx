import * as d3 from 'd3';
import { InitScale, InitAxisCall, InitPathCall } from '../../../helpers/init';

describe('init helpers for d3', () => {
  describe('InitScale', () => {
    const target = { w: 800, h: 400 };

    it('uses reversed x range [w, 0] and normal y range [h, 0] by default', () => {
      const scales = InitScale(target);
      expect(scales.x.range()).toEqual([800, 0]);
      expect(scales.y.range()).toEqual([400, 0]);

      scales.x.domain([0, 10]);
      scales.y.domain([0, 100]);
      expect(scales.x(0)).toBe(800);
      expect(scales.x(10)).toBe(0);
      expect(scales.y(0)).toBe(400);
      expect(scales.y(100)).toBe(0);
    });

    it('sets x range [0, w] when reverse is false', () => {
      const scales = InitScale(target, false);
      expect(scales.x.range()).toEqual([0, 800]);
      expect(scales.y.range()).toEqual([400, 0]);

      scales.x.domain([0, 10]);
      expect(scales.x(0)).toBe(0);
      expect(scales.x(10)).toBe(800);
    });

    it('sets y range [0, h] when reverseY is true', () => {
      const scalesDefaultX = InitScale(target, true, true);
      expect(scalesDefaultX.x.range()).toEqual([800, 0]);
      expect(scalesDefaultX.y.range()).toEqual([0, 400]);

      const scalesForward = InitScale(target, false, true);
      expect(scalesForward.x.range()).toEqual([0, 800]);
      expect(scalesForward.y.range()).toEqual([0, 400]);

      scalesForward.y.domain([0, 100]);
      expect(scalesForward.y(0)).toBe(0);
      expect(scalesForward.y(100)).toBe(400);
    });
  });

  describe('InitAxisCall', () => {
    it('returns x and y axis generators configured with ticks and tickFormat', () => {
      const axes = InitAxisCall(5);

      expect(typeof axes.x).toBe('function');
      expect(typeof axes.y).toBe('function');
      expect(axes.x.tickArguments()).toEqual([10]);
      expect(axes.y.tickArguments()).toEqual([5]);
      expect(axes.x.tickFormat()).toBeNull();

      const yFormat = axes.y.tickFormat();
      expect(typeof yFormat).toBe('function');
      expect(yFormat?.(1234, 0)).toBe(d3.format('.2n')(1234));
      expect(yFormat?.(0.00456, 0)).toBe(d3.format('.2n')(0.00456));
    });

    it('forwards the provided count to y axis ticks', () => {
      const axes = InitAxisCall(8);
      expect(axes.y.tickArguments()).toEqual([8]);
    });
  });

  describe('InitPathCall', () => {
    it('returns a d3 line generator mapping { x, y } through target.scales', () => {
      const scales = InitScale({ w: 800, h: 400 }, false, false);
      scales.x.domain([0, 10]);
      scales.y.domain([0, 100]);
      const target = { scales };

      const line = InitPathCall(target);
      const data = [
        { x: 0, y: 0 },
        { x: 5, y: 50 },
        { x: 10, y: 100 },
      ];

      expect(line.x()(data[1], 1, data)).toBe(400);
      expect(line.y()(data[1], 1, data)).toBe(200);
      expect(line(data)).toBe('M0,400L400,200L800,0');
      expect(line([])).toBeNull();
    });
  });
});
