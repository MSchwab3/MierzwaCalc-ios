/// <reference types="expo" />
/// <reference types="react-native" />

declare module "*.png" {
  const value: any;
  export = value;
}

declare module "*.jpg" {
  const value: any;
  export = value;
}

declare module "*.jpeg" {
  const value: any;
  export = value;
}

declare module "*.gif" {
  const value: any;
  export = value;
}

declare module "*.svg" {
  import * as React from "react";
  const content: React.FC<any>;
  export default content;
}
