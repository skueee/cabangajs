export class Address {
  /**
   *
   * @param city - The city
   * @param street - The street
   * @param houseNumber - The number
   * @param boxNumber - The box number (if applicable)
   * @param postalCode - The postal code
   * @param country - The country
   */
  constructor(
    public city: string,
    public street: string,
    public houseNumber: string,
    public boxNumber: string | null,
    public postalCode: string,
    public country: string | null,
  ) {}
}
