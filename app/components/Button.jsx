import { Button } from "@shopify/polaris";

export default function UpdateButton({ onClick, loading }) {
  return (
    <Button variant="primary" onClick={onClick} loading={loading}>
      Update Titles
    </Button>
  );
}