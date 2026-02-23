#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LEXER_IMPLEMENTATION
#include "lexer.h"

int main() {
	const char *expression = "-(41+23)*(12/33)-31";
	Lexer lexer;
	lexer_init(&lexer, expression);

	printf("Tokenizing Expression: %s\n", expression);
	printf("--------------------------------------------------\n");

	Token token;
	do {
		token = get_next_token(&lexer);
		if (token.type == TOKEN_NUMBER) {
			printf("Token: %-10s | Value: %d\n", get_token_name(token.type), token.value);
		} else {
			printf("Token: %-10s | Value: N/A\n", get_token_name(token.type));
		}
	} while (token.type != TOKEN_EOF && token.type != TOKEN_ERROR);

	return 0;
}
