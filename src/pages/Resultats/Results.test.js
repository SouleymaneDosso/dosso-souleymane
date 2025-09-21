// Results/index.test.js
import { formatJobList } from './'

test('Ceci est mon premier test', () => {
  // Ici, on vérifie un cas simple
  const result = formatJobList('JavaScript', 3, 0)
  expect(result).toBe('JavaScript,')
})
