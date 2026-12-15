import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { GlassPreview } from './GlassPreview';

describe('GlassPreview', () => {
  it('renders the default glass effect and its CSS', () => {
    render(<GlassPreview />);
    expect(screen.getByText('Blur: 10px')).toBeInTheDocument();
    const css = screen.getByText(/backdrop-filter/);
    expect(css).toHaveTextContent('backdrop-filter: blur(10px);');
    expect(css).toHaveTextContent('background-color: rgba(255, 255, 255, 0.1);');
    expect(screen.getByText('Glass Effect')).toHaveStyle({
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    });
  });

  it('uses a custom base colour', () => {
    render(<GlassPreview backgroundColor="rgba(0, 0, 0, 0.8)" />);
    expect(screen.getByText(/backdrop-filter/)).toHaveTextContent(
      'background-color: rgba(0, 0, 0, 0.1);'
    );
  });

  it('saves the current blur and opacity', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<GlassPreview onSave={onSave} />);
    await user.click(screen.getByRole('button', { name: 'Save Glass Effect' }));
    expect(onSave).toHaveBeenCalledWith(10, 0.1);
  });

  it('hides the save button when no onSave handler is given', () => {
    render(<GlassPreview />);
    expect(screen.queryByRole('button', { name: 'Save Glass Effect' })).not.toBeInTheDocument();
  });
});
