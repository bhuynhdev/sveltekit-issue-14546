<script>
  // @ts-nocheck
  import { listScore, updateScore } from "./data.remote";
  const score = listScore();
</script>

<div>
  {#each score.current || [] as [name, data], i (name)}
    <form
      {...updateScore.for(name).enhance(async ({ submit }) => await submit())}
    >
      <p>SCORE {name}</p>
      <input type="hidden" name="name" value={name} />
        <input
          type="radio"
          name="score"
          id={`${name}-myscore`}
          value={1}
          checked={data === 1}
        />
        <label for={`${name}-myscore`}>1</label>
      <button type="submit">Submit</button>
    </form>
  {/each}
</div>

