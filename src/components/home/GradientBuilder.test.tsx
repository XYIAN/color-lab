import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Gradient } from '@/types';
import { GradientBuilder } from './GradientBuilder';

const cssOutput = () => screen.getByText(/^background:/);

describe('GradientBuilder', () => {
  it('renders the default two-stop linear gradient', () => {
    render(<GradientBuilder />);
    expect(screen.getByRole('heading', { name: 'Gradient Builder' })).toBeInTheDocument();
    expect(cssOutput()).toHaveTextContent(
      'background: linear-gradient(45deg, #FF6B6B, #4ECDC4);'
    );
    expect(screen.getByText('Colors (2/5)')).toBeInTheDocument();
  });

  it('hides the save button when no onSave handler is given', () => {
    render(<GradientBuilder />);
    expect(screen.queryByRole('button', { name: 'Save Gradient' })).not.toBeInTheDocument();
  });

  it('applies a preset angle, including 0 degrees', async () => {
    const user = userEvent.setup();
    render(<GradientBuilder />);
    await user.click(screen.getByRole('button', { name: '90°' }));
    expect(cssOutput()).toHaveTextContent('linear-gradient(90deg,');
    await user.click(screen.getByRole('button', { name: '0°' }));
    expect(cssOutput()).toHaveTextContent('linear-gradient(0deg,');
  });

  it('adds stops up to the limit of five and no further', async () => {
    const user = userEvent.setup();
    render(<GradientBuilder />);
    await user.click(screen.getByRole('button', { name: 'Add Color' }));
    expect(screen.getByText('Colors (3/5)')).toBeInTheDocument();
    expect(cssOutput()).toHaveTextContent('#FF6B6B, #4ECDC4, #FFFFFF');

    await user.click(screen.getByRole('button', { name: 'Add #45B7D1' }));
    await user.click(screen.getByRole('button', { name: 'Add #96CEB4' }));
    expect(screen.getByText('Colors (5/5)')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add Color' })).not.toBeInTheDocument();

    const quickColor = screen.getByRole('button', { name: 'Add #FFEAA7' });
    expect(quickColor).toBeDisabled();
    await user.click(quickColor);
    expect(screen.getByText('Colors (5/5)')).toBeInTheDocument();
    expect(cssOutput()).toHaveTextContent(
      'linear-gradient(45deg, #FF6B6B, #4ECDC4, #FFFFFF, #45B7D1, #96CEB4)'
    );
  });

  it('saves the current gradient', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn<(gradient: Gradient) => void>();
    render(<GradientBuilder onSave={onSave} />);

    const name = screen.getByPlaceholderText('Enter gradient name');
    await user.clear(name);
    await user.type(name, 'Sunset');
    await user.click(screen.getByRole('button', { name: '135°' }));
    await user.click(screen.getByRole('button', { name: 'Save Gradient' }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave.mock.calls[0][0]).toMatchObject({
      name: 'Sunset',
      colors: ['#FF6B6B', '#4ECDC4'],
      direction: 'linear',
      angle: 135,
    });
  });

  it('randomises to a valid gradient', async () => {
    const user = userEvent.setup();
    render(<GradientBuilder />);
    await user.click(screen.getByRole('button', { name: 'Random' }));
    expect(cssOutput()).toHaveTextContent(/linear-gradient\(45deg, (#[0-9A-F]{6}(, )?){2,4}\);/);
  });
});
