const AmountOptions = ({ max }) =>
  Array.from({ length: max }, (_, index) => {
    const amount = index + 1;
    return (
      <option key={amount} value={amount}>
        {amount}
      </option>
    );
  });

export default AmountOptions;
