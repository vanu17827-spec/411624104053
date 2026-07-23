import Button from "../atoms/Button";
import InputField from "../atoms/Inputfield";
export default function SearchBar() {
  return (
    <div>
      <InputField placeholder="Search here..." />
      <Button text="Search" />
    </div>
  );
}
