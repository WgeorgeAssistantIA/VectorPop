import 'dart:io';
import 'dart:math' as math;

import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;
import 'package:vectorpop/color_cleanup.dart';

void main() {
  // Regression 2.2.0 : les nuances rares d'un JPEG devenaient noires.
  for (final name in ['mascot', 'logo']) {
    test('JPEG source stays close to the original colors ($name)', () {
      final png = img.decodePng(File('assets/samples/sample_$name.png').readAsBytesSync())!;
      final flat = img.Image(width: png.width, height: png.height)
        ..clear(img.ColorRgb8(255, 255, 255));
      img.compositeImage(flat, png);
      final small = img.copyResize(flat, width: 200, interpolation: img.Interpolation.average);
      final jpeg = img.decodeJpg(img.encodeJpg(small, quality: 60))!;

      final out = ColorCleanup.quantize(jpeg, 64);
      final colors = <int>{};
      var farOff = 0;
      for (final p in out) {
        final o = jpeg.getPixel(p.x, p.y);
        final d = math.sqrt(math.pow(p.r - o.r, 2) + math.pow(p.g - o.g, 2) + math.pow(p.b - o.b, 2));
        if (d > 60) farOff++;
        colors.add((p.r.toInt() << 16) | (p.g.toInt() << 8) | p.b.toInt());
      }
      expect(colors.length, lessThanOrEqualTo(64));
      // Octree : ~3200 pixels sur 40000. Ici : moins de 10.
      expect(farOff, lessThan(40));
    });
  }

  test('flat image keeps its exact colors, and alpha is preserved', () {
    final src = img.Image(width: 20, height: 20, numChannels: 4)
      ..clear(img.ColorRgba8(200, 30, 60, 255));
    for (var x = 0; x < 20; x++) {
      src.setPixelRgba(x, 0, 10, 20, 30, 255);
      src.setPixelRgba(x, 1, 0, 0, 0, 0);
    }
    final out = ColorCleanup.quantize(src, 64);
    final a = out.getPixel(5, 10), b = out.getPixel(5, 0);
    expect([a.r, a.g, a.b, a.a], [200, 30, 60, 255]);
    expect([b.r, b.g, b.b, b.a], [10, 20, 30, 255]);
    expect(out.getPixel(5, 1).a, 0);
  });
}
