import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CityFilter from '../CityFilter';

describe('CityFilter', () => {
  const mockCities = ['Berlin', 'Munich', 'Hamburg', 'Cologne'];
  const mockOnCityChange = vi.fn();
  const mockOnClear = vi.fn();

  it('should render city filter with input and station count', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity=""
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={10}
        totalCount={50}
      />
    );

    expect(screen.getByLabelText(/filter by city/i)).toBeInTheDocument();
    expect(screen.getByText((_content, element) => {
      return element?.textContent === 'Showing 10 of 50 stations';
    })).toBeInTheDocument();
  });

  it('should call onCityChange when input value changes', async () => {
    const user = userEvent.setup();
    render(
      <CityFilter
        cities={mockCities}
        selectedCity=""
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={10}
        totalCount={50}
      />
    );

    const input = screen.getByLabelText(/filter by city/i);
    await user.type(input, 'Berlin');

    expect(mockOnCityChange).toHaveBeenCalled();
  });

  it('should show clear button when city is selected', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={5}
        totalCount={50}
      />
    );

    const clearButton = screen.getByRole('button', { name: /clear/i });
    expect(clearButton).toBeInTheDocument();
  });

  it('should call onClear when clear button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={5}
        totalCount={50}
      />
    );

    const clearButton = screen.getByRole('button', { name: /clear/i });
    await user.click(clearButton);

    expect(mockOnClear).toHaveBeenCalledTimes(1);
  });

  it('should display correct station counts', () => {
    const { rerender } = render(
      <CityFilter
        cities={mockCities}
        selectedCity=""
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={50}
        totalCount={50}
      />
    );

    expect(screen.getByText((_content, element) => {
      return element?.textContent === 'Showing 50 of 50 stations';
    })).toBeInTheDocument();

    rerender(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
        onClear={mockOnClear}
        stationCount={5}
        totalCount={50}
      />
    );

    expect(screen.getByText((_content, element) => {
      return element?.textContent === 'Showing 5 of 50 stations';
    })).toBeInTheDocument();
  });
});

