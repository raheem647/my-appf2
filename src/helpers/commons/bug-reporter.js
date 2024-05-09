export const lzBrShowBugReporter = () => {
  const reduxDispatch = window.reduxStore.dispatch;
  reduxDispatch({ type: 'set', showingBugReporter: true });
  console.log('INITIATED BUG REPORTER...');
}
