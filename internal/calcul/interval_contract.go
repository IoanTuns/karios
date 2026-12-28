package calcul

// IntervalContract are limite inclusive. Un interval necunoscut nu restrânge istoricul.
type IntervalContract struct {
	Inceput string `json:"inceput"`
	Sfarsit string `json:"sfarsit"`
}

func (i IntervalContract) Contine(data string) bool {
	return data >= i.Inceput && (i.Sfarsit == "" || data <= i.Sfarsit)
}

func (i IntervalContract) Limite(deLa, panaLa string) (string, string) {
	if i.Sfarsit != "" {
		panaLa = min(panaLa, i.Sfarsit)
	}
	return max(deLa, i.Inceput), panaLa
}

func (i IntervalContract) Intersecteaza(deLa, panaLa string) bool {
	a, b := i.Limite(deLa, panaLa)
	return a <= b
}
