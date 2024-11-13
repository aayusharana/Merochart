import React, { useState } from "react";
import { Checkbox } from "antd";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { Container, StyledCheckbox, Label } from "./index.styled";

interface CheckBoxProps {
  options: string[];
  checkAllLabel?: string;
}

interface CheckOneProps {
  option: string;
}

interface MultiCheckProps {
  options: string[];
}

interface MaleFemaleProps {
  maleLabel?: string;
  femaleLabel?: string;
  otherslabel?: string;
}

const CheckAll: React.FC<CheckBoxProps> = ({
  options,
  checkAllLabel = "Check All",
}) => {
  const [checkedList, setCheckedList] = useState<string[]>([]);
  const [checkAll, setCheckAll] = useState<boolean>(false);
  const [indeterminate, setIndeterminate] = useState<boolean>(false);

  const onChange = (list: string[]) => {
    setCheckedList(list);
    setIndeterminate(!!list.length && list.length < options.length);
    setCheckAll(list.length === options.length);
  };

  const onCheckAllChange = (e: CheckboxChangeEvent) => {
    const isChecked = e.target.checked;
    setCheckedList(isChecked ? options : []);
    setIndeterminate(false);
    setCheckAll(isChecked);
  };

  return (
    <Container>
      <StyledCheckbox
        indeterminate={indeterminate}
        onChange={onCheckAllChange}
        checked={checkAll}
      >
        <Label>{checkAllLabel}</Label>
      </StyledCheckbox>

      <Checkbox.Group
        options={options}
        value={checkedList}
        onChange={onChange}
      />
    </Container>
  );
};
const MaleFemaleCheck: React.FC<MaleFemaleProps> = ({
  maleLabel = "Male",
  femaleLabel = "Female",
  otherslabel = "others",
}) => {
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  const onChange = (gender: string) => {
    setSelectedGender(selectedGender === gender ? null : gender);
  };

  return (
    <Container>
      <StyledCheckbox
        checked={selectedGender === "male"}
        onChange={() => onChange("male")}
      >
        <Label>{maleLabel}</Label>
      </StyledCheckbox>

      <StyledCheckbox
        checked={selectedGender === "female"}
        onChange={() => onChange("female")}
      >
        <Label>{femaleLabel}</Label>
      </StyledCheckbox>

      <StyledCheckbox
        checked={selectedGender === "others"}
        onChange={() => onChange("others")}
      >
        <Label>{otherslabel}</Label>
      </StyledCheckbox>
    </Container>
  );
};

const CheckOne: React.FC<CheckOneProps> = ({ option }) => {
  const [checked, setChecked] = useState<boolean>(false);

  const onChange = (e: CheckboxChangeEvent) => {
    setChecked(e.target.checked);
  };

  return (
    <Container>
      <StyledCheckbox checked={checked} onChange={onChange}>
        <Label>{option}</Label>
      </StyledCheckbox>
    </Container>
  );
};

const MultiCheck: React.FC<MultiCheckProps> = ({ options }) => {
  const [checkedList, setCheckedList] = useState<string[]>([]);

  const onChange = (checkedValues: string[]) => {
    setCheckedList(checkedValues);
  };

  return (
    <Container>
      <Checkbox.Group
        options={options}
        value={checkedList}
        onChange={onChange}
      />
    </Container>
  );
};

const CheckBoxComponents = {
  CheckAll,
  MaleFemaleCheck,
  CheckOne,
  MultiCheck,
};

export default CheckBoxComponents;
