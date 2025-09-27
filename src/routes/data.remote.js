// @ts-check
import * as v from 'valibot'
import { form, query } from '$app/server'

let SCORE = {
  "amy": 3,
  "bob": 2
};

export const listScore = query(async () => {
  const dataAsPromise = await new Promise(resolve => resolve(Object.entries(SCORE)))
  return dataAsPromise
})

export const updateScore = form(
  v.object({
    name: v.picklist(['amy', 'bob']),
    score: v.pipe(v.string(), v.transform(Number))
  }),
  async (form) => {
    const { name, score } = form
    SCORE[name] = score
    await listScore().refresh()
  }
)
