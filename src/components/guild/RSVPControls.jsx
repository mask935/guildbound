import Button from "../ui/Button";

const states = ["attending", "maybe", "declined"];

export default function RSVPControls({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {states.map((state) => (
        <Button
          key={state}
          variant={value === state ? "primary" : "secondary"}
          onClick={() => onChange(state)}
        >
          {state}
        </Button>
      ))}
    </div>
  );
}