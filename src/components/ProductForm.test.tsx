import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ProductForm } from './ProductForm';

describe('ProductForm', () => {
  it('should render the form elements correctly', () => {
    render(<ProductForm onAdd={vi.fn()} />);
    
    expect(screen.getByText('รหัสสินค้า')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ADD' })).toBeInTheDocument();
  });

  it('should format input as user types', async () => {
    const user = userEvent.setup();
    render(<ProductForm onAdd={vi.fn()} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, '12345abcde');
    
    expect(input).toHaveValue('12345-ABCDE');
  });

  it('should show error if length is less than 35', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<ProductForm onAdd={mockOnAdd} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, '123');
    
    const button = screen.getByRole('button', { name: 'ADD' });
    await user.click(button);
    
    expect(screen.getByText('กรุณากรอกรหัสสินค้าให้ครบ 30 หลัก')).toBeInTheDocument();
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('should call onAdd and clear input if successful', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn().mockResolvedValue(undefined);
    render(<ProductForm onAdd={mockOnAdd} />);
    
    const input = screen.getByRole('textbox');
    const fullCode = '111112222233333444445555566666';
    await user.type(input, fullCode);
    
    const button = screen.getByRole('button', { name: 'ADD' });
    await user.click(button);
    
    expect(mockOnAdd).toHaveBeenCalledWith('11111-22222-33333-44444-55555-66666');
    expect(input).toHaveValue('');
  });
});
