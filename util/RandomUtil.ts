export class RandomUtil {
  static pickRandom<T>(values: T[]): T {
    const randomIndex = Math.floor(Math.random() * values.length);
    return values[randomIndex];
  }
}