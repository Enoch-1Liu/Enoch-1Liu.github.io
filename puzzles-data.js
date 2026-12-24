// ONLY Add puzzles into this file!
const PUZZLES = [
  {
    topic: 'Probability',
    title: 'Uniform Draws Until Sum Exceeds 1',
    featured: true,
    prompt: String.raw`Let $U_1, U_2, \dots \stackrel{\text{i.i.d.}}{\sim} \text{Uniform}(0, 1)$. What is the expected number of draws $N$ needed for their sum $\sum_{i=1}^{N} U_i$ to exceed $1$?`,
    hint: String.raw`Compute $P(N > k) = P(U_1 + \dots + U_k \le 1)$ as the volume of a $k$-dimensional simplex, then use the tail-sum formula.`,
    solution: String.raw`The region $\{u_i \ge 0,\; \sum_{i=1}^k u_i \le 1\}$ is the standard $k$-simplex with volume $\frac{1}{k!}$, so $P(N > k) = \frac{1}{k!}$. Therefore,
    $$\mathbb{E}[N] = \sum_{k=0}^{\infty} P(N > k) = \sum_{k=0}^{\infty} \frac{1}{k!} = e \approx 2.71828.$$`,
  },
  {
    topic: 'Combinatorics',
    title: 'Ants on a Meter Stick',
    featured: true,
    prompt: String.raw`$100$ ants are placed at arbitrary positions on a $1$-meter stick, each facing either left or right. They all walk at $1\text{ m/min}$. Whenever two ants collide, both instantaneously reverse direction. What is the maximum time until all ants have fallen off the stick?`,
    hint: 'Does it matter whether two colliding ants bounce off each other or simply pass right through each other?',
    solution: String.raw`Since the ants are indistinguishable, an elastic collision is identical to two ants walking straight through each other without changing speed or direction. Thus the last ant leaves in at most $1$ minute.`,
  },
  {
    topic: 'Symmetry',
    title: 'The Lost Boarding Pass',
    featured: true,
    prompt: String.raw`$100$ passengers board a $100$-seat plane one by one. The first passenger loses their ticket and picks a seat uniformly at random. Every subsequent passenger takes their assigned seat if available, or picks a random open seat otherwise. What is the probability the $100\text{th}$ passenger gets their own seat?`,
    hint: 'Track only two special seats: Seat 1 and Seat 100. Every random choice is equally likely to hit either one.',
    solution: String.raw`Whenever a displaced passenger picks randomly, they either choose Seat $1$ (ending the chain so Passenger $100$ gets Seat $100$), choose Seat $100$ (so Passenger $100$ loses their seat), or pick another seat (continuing the process). By symmetry, Seat $1$ and Seat $100$ are equally likely to be taken first, so the probability is $\frac{1}{2}$.`,
  },
  // Continue adding
];
