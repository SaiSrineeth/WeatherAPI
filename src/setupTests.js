// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Provide a minimal canvas context for Chart.js in JSDOM tests
HTMLCanvasElement.prototype.getContext = function () {
	return {
		fillRect: () => {},
		clearRect: () => {},
		getImageData: (x, y, w, h) => ({ data: new Array(w * h * 4) }),
		putImageData: () => {},
		createImageData: () => [],
		setTransform: () => {},
		drawImage: () => {},
		save: () => {},
		restore: () => {},
		beginPath: () => {},
		moveTo: () => {},
		lineTo: () => {},
		closePath: () => {},
		stroke: () => {},
		fillText: () => {},
		measureText: () => ({ width: 0 }),
		transform: () => {},
		translate: () => {},
		scale: () => {},
		rotate: () => {},
		arc: () => {},
		fill: () => {},
		rect: () => {},
		clip: () => {},
	};
};

// Mock react-chartjs-2 to avoid Chart.js DOM issues in JSDOM tests
jest.mock('react-chartjs-2', () => ({
	Line: () => null,
	Bar: () => null,
	Pie: () => null,
}));

// Ensure tests have an API key to avoid runtime errors when WeatherService checks for it
process.env.REACT_APP_WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'test-key-for-jest';
