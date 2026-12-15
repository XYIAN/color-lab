import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { GradientCard } from './GradientCard';

const GRADIENT = 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';

describe('GradientCard', () => {
  it('shows the title and gradient CSS', () => {
    render(<GradientCard gradient={GRADIENT} title="Sunset" />);
    expect(screen.getByRole('heading', { name: 'Sunset' })).toBeInTheDocument();
    expect(screen.getByText(GRADIENT)).toBeInTheDocument();
  });

  it('copies the CSS declaration to the clipboard', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    render(<GradientCard gradient={GRADIENT} />);
    await user.click(screen.getByRole('button', { name: 'Copy CSS' }));
    expect(writeText).toHaveBeenCalledWith(`background: ${GRADIENT};`);
  });

  it('calls onSave from the heart button', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<GradientCard gradient={GRADIENT} onSave={onSave} />);
    await user.click(screen.getByRole('button', { name: 'Save gradient' }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
