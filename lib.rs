use anchor_lang::prelude::*;

// IMPORTANTE: reemplaza este identificador por el que genere Anchor.
// Debe coincidir con el Program ID de Anchor.toml después de crear la keypair.
declare_id!("Fg6PaFpoGXkYsidMpWxTWqkZqkZ7f5gk4fZ9Qz9vQv9");

#[program]
pub mod task_chain {
    use super::*;

    pub fn create_task(
        ctx: Context<CreateTask>,
        task_id: u64,
        title: String,
    ) -> Result<()> {
        require!(!title.trim().is_empty(), TaskChainError::EmptyTitle);
        require!(title.len() <= 100, TaskChainError::TitleTooLong);

        let task = &mut ctx.accounts.task;
        task.owner = ctx.accounts.owner.key();
        task.task_id = task_id;
        task.title = title;
        task.completed = false;
        task.created_at = Clock::get()?.unix_timestamp;

        msg!("Tarea creada: {}", task.title);
        Ok(())
    }

    pub fn complete_task(ctx: Context<UpdateTask>) -> Result<()> {
        let task = &mut ctx.accounts.task;
        require!(!task.completed, TaskChainError::AlreadyCompleted);
        task.completed = true;
        msg!("Tarea completada: {}", task.title);
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(task_id: u64)]
pub struct CreateTask<'info> {
    #[account(
        init,
        payer = owner,
        space = 8 + Task::INIT_SPACE,
        seeds = [b"task", owner.key().as_ref(), &task_id.to_le_bytes()],
        bump
    )]
    pub task: Account<'info, Task>,
    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateTask<'info> {
    #[account(
        mut,
        seeds = [b"task", owner.key().as_ref(), &task.task_id.to_le_bytes()],
        bump,
        has_one = owner
    )]
    pub task: Account<'info, Task>,
    pub owner: Signer<'info>,
}

#[account]
#[derive(InitSpace)]
pub struct Task {
    pub owner: Pubkey,
    pub task_id: u64,
    #[max_len(100)]
    pub title: String,
    pub completed: bool,
    pub created_at: i64,
}

#[error_code]
pub enum TaskChainError {
    #[msg("El título no puede estar vacío.")]
    EmptyTitle,
    #[msg("El título no puede superar 100 caracteres.")]
    TitleTooLong,
    #[msg("Esta tarea ya fue completada.")]
    AlreadyCompleted,
}
