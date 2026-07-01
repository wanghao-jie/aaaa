jest.mock('web-vitals', () => ({
  getCLS: jest.fn(),
  getFID: jest.fn(),
  getFCP: jest.fn(),
  getLCP: jest.fn(),
  getTTFB: jest.fn(),
}));

const reportWebVitals = require('./reportWebVitals').default;
const webVitals = require('web-vitals');

describe('reportWebVitals', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls all web-vitals functions when given a valid callback', async () => {
    const onPerfEntry = (entry) => {};
    reportWebVitals(onPerfEntry);

    // Flush microtask queue for the dynamic import promise chain
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(webVitals.getCLS).toHaveBeenCalledWith(onPerfEntry);
    expect(webVitals.getFID).toHaveBeenCalledWith(onPerfEntry);
    expect(webVitals.getFCP).toHaveBeenCalledWith(onPerfEntry);
    expect(webVitals.getLCP).toHaveBeenCalledWith(onPerfEntry);
    expect(webVitals.getTTFB).toHaveBeenCalledWith(onPerfEntry);
  });

  it('does not call web-vitals when no callback is provided', async () => {
    reportWebVitals();
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
  });

  it('does not call web-vitals when callback is not a function', async () => {
    reportWebVitals('not-a-function');
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(webVitals.getCLS).not.toHaveBeenCalled();
  });

  it('does not call web-vitals when callback is null', async () => {
    reportWebVitals(null);
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(webVitals.getCLS).not.toHaveBeenCalled();
  });
});
