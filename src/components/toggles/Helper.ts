const createUUID = (): string => {
  const pattern = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx";
  return pattern.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

interface TogglesPropsInterface {
  accordion: boolean;
  iconPosition: "left" | "right";
  boxedMode: boolean;
  showDivider: boolean;
  titleColor: "default" | "primary" | "secondary";
}

interface ToggleGroupContext {
  uuid: string;
  options: Readonly<TogglesPropsInterface>;
  register: (id: string, close: () => void) => () => void;
  toggle: (id: string) => void;
}

export type { ToggleGroupContext, TogglesPropsInterface };
export default createUUID;
