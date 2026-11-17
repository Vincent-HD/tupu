// A translation has exactly the keys of the English source, so a missing or
// misspelled key fails the typecheck instead of showing English at runtime.
export type Messages<Source> = {
  readonly [Key in keyof Source]: Source[Key] extends string ? string : Messages<Source[Key]>;
};
