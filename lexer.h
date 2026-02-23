#ifndef LEXER_H
#define LEXER_H

// clang-format off

#include <ctype.h>

// -----------------------------------------------------------------------------
// Interface: Types and Declarations
// -----------------------------------------------------------------------------

typedef enum {
	TOKEN_NUMBER,
	TOKEN_PLUS,      // '+'
	TOKEN_MINUS,     // '-'
	TOKEN_MULTIPLY,  // '*'
	TOKEN_DIVIDE,    // '/'
	TOKEN_LPAREN,    // '('
	TOKEN_RPAREN,    // ')'
	TOKEN_EOF,       // End of expression
	TOKEN_ERROR      // Unknown character
} TokenType;

typedef struct {
	TokenType type;
	int value; 
} Token;

typedef struct {
	const char* text;
	int pos;
	char current_char;
} Lexer;

// Function declarations
void lexer_init(Lexer* lexer, const char* text);
void lexer_advance(Lexer* lexer);
void lexer_skip_whitespace(Lexer* lexer);
int lexer_integer(Lexer* lexer);
Token get_next_token(Lexer* lexer);
const char* get_token_name(TokenType type);

#endif // LEXER_H


// -----------------------------------------------------------------------------
// Implementation
// -----------------------------------------------------------------------------
#ifdef LEXER_IMPLEMENTATION

void lexer_init(Lexer* lexer, const char* text) {
	lexer->text = text;
	lexer->pos = 0;
	lexer->current_char = text[0];
}

void lexer_advance(Lexer* lexer) {
	lexer->pos++;
	if (lexer->text[lexer->pos] == '\0') {
		lexer->current_char = '\0';
	} else {
		lexer->current_char = lexer->text[lexer->pos];
	}
}

void lexer_skip_whitespace(Lexer* lexer) {
	while (lexer->current_char != '\0' && isspace(lexer->current_char)) {
		lexer_advance(lexer);
	}
}

int lexer_integer(Lexer* lexer) {
	int result = 0;
	while (lexer->current_char != '\0' && isdigit(lexer->current_char)) {
		result = result * 10 + (lexer->current_char - '0');
		lexer_advance(lexer);
	}
	return result;
}

Token get_next_token(Lexer* lexer) {
	while (lexer->current_char != '\0') {
		if (isspace(lexer->current_char)) {
			lexer_skip_whitespace(lexer);
			continue;
		}

		if (isdigit(lexer->current_char)) {
			Token token = {TOKEN_NUMBER, lexer_integer(lexer)};
			return token;
		}

		switch (lexer->current_char) {
			case '+': lexer_advance(lexer); return (Token){TOKEN_PLUS, 0};
			case '-': lexer_advance(lexer); return (Token){TOKEN_MINUS, 0};
			case '*': lexer_advance(lexer); return (Token){TOKEN_MULTIPLY, 0};
			case '/': lexer_advance(lexer); return (Token){TOKEN_DIVIDE, 0};
			case '(': lexer_advance(lexer); return (Token){TOKEN_LPAREN, 0};
			case ')': lexer_advance(lexer); return (Token){TOKEN_RPAREN, 0};
			default:  
				lexer_advance(lexer); 
				return (Token){TOKEN_ERROR, 0};
		}
	}

	return (Token){TOKEN_EOF, 0};
}

const char* get_token_name(TokenType type) {
	switch (type) {
		case TOKEN_NUMBER:   return "NUMBER";
		case TOKEN_PLUS:     return "PLUS";
		case TOKEN_MINUS:    return "MINUS";
		case TOKEN_MULTIPLY: return "MULTIPLY";
		case TOKEN_DIVIDE:   return "DIVIDE";
		case TOKEN_LPAREN:   return "LPAREN";
		case TOKEN_RPAREN:   return "RPAREN";
		case TOKEN_EOF:      return "EOF";
		default:             return "ERROR";
	}
}

#endif // LEXER_IMPLEMENTATION
