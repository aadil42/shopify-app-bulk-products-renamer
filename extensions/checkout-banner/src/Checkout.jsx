import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  return (
    <s-banner heading="🎉 Free shipping on orders over ₹999!">
      <s-text>Add more items to qualify for free shipping.</s-text>
    </s-banner>
  );
}