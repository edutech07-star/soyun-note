import { render, screen, fireEvent } from '@testing-library/react';
import SubjectSelector from '@/components/SubjectSelector';

describe('SubjectSelector', () => {
  it('5개 과목 버튼을 렌더링한다', () => {
    render(<SubjectSelector selected={null} onSelect={() => {}} />);
    expect(screen.getByText('국어')).toBeInTheDocument();
    expect(screen.getByText('영어')).toBeInTheDocument();
    expect(screen.getByText('수학')).toBeInTheDocument();
    expect(screen.getByText('과학')).toBeInTheDocument();
    expect(screen.getByText('역사')).toBeInTheDocument();
  });

  it('과목 클릭 시 onSelect가 호출된다', () => {
    const onSelect = jest.fn();
    render(<SubjectSelector selected={null} onSelect={onSelect} />);
    fireEvent.click(screen.getByText('수학'));
    expect(onSelect).toHaveBeenCalledWith('수학');
  });

  it('선택된 과목에 active 스타일이 적용된다', () => {
    const { rerender } = render(<SubjectSelector selected={null} onSelect={() => {}} />);
    rerender(<SubjectSelector selected="국어" onSelect={() => {}} />);
    const 국어Button = screen.getByText('국어').closest('button');
    expect(국어Button?.className).toContain('bg-blue-500');
  });
});
