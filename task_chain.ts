import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { assert } from "chai";
import { TaskChain } from "../target/types/task_chain";

describe("task_chain", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.TaskChain as Program<TaskChain>;
  const taskId = new anchor.BN(1);
  const title = "Preparar entrega de Solana";

  const [taskPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [
      Buffer.from("task"),
      provider.wallet.publicKey.toBuffer(),
      taskId.toArrayLike(Buffer, "le", 8),
    ],
    program.programId
  );

  it("crea una tarea", async () => {
    await program.methods
      .createTask(taskId, title)
      .accounts({
        task: taskPda,
        owner: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const task = await program.account.task.fetch(taskPda);
    assert.equal(task.title, title);
    assert.equal(task.completed, false);
    assert.equal(task.owner.toBase58(), provider.wallet.publicKey.toBase58());
  });

  it("marca la tarea como completada", async () => {
    await program.methods
      .completeTask()
      .accounts({
        task: taskPda,
        owner: provider.wallet.publicKey,
      })
      .rpc();

    const task = await program.account.task.fetch(taskPda);
    assert.equal(task.completed, true);
  });
});
