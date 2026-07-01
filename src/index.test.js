describe('index.js', () => {
  let mockRender;
  let mockCreateRoot;
  let mockReportWebVitals;

  beforeEach(() => {
    jest.resetModules();

    mockRender = jest.fn();
    mockCreateRoot = jest.fn(() => ({ render: mockRender }));
    mockReportWebVitals = jest.fn();

    jest.doMock('react-dom/client', () => ({
      createRoot: mockCreateRoot,
    }));
    jest.doMock('./reportWebVitals', () => ({
      __esModule: true,
      default: mockReportWebVitals,
    }));

    const rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.appendChild(rootElement);
  });

  afterEach(() => {
    const rootElement = document.getElementById('root');
    if (rootElement) {
      document.body.removeChild(rootElement);
    }
  });

  it('renders App into the root element', () => {
    require('./index');

    expect(mockCreateRoot).toHaveBeenCalledWith(
      document.getElementById('root')
    );
    expect(mockRender).toHaveBeenCalled();
  });

  it('calls reportWebVitals', () => {
    require('./index');

    expect(mockReportWebVitals).toHaveBeenCalled();
  });
});
