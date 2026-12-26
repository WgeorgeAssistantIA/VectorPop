import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:vectorpop/license.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('refused until preferences are loaded', () {
    expect(AiTrial().isAvailable(AiFeature.upscale), isFalse);
  });

  test('one trial per feature, independent and persistent', () async {
    final trial = AiTrial();
    await trial.load();
    expect(trial.isAvailable(AiFeature.upscale), isTrue);
    expect(trial.isAvailable(AiFeature.detourage), isTrue);

    await trial.markUsed(AiFeature.upscale);
    expect(trial.isAvailable(AiFeature.upscale), isFalse);
    expect(trial.isAvailable(AiFeature.detourage), isTrue);

    final reloaded = AiTrial();
    await reloaded.load();
    expect(reloaded.isAvailable(AiFeature.upscale), isFalse);
    expect(reloaded.isAvailable(AiFeature.detourage), isTrue);
  });
}
