import type { FastifyPluginAsync } from 'fastify'
import { getBooksById } from '../../../../db/helpers/books.js'

interface RouteParams {
  id: string;
}

const bookByIdRoute: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: RouteParams }>('/books/:id', async(request, reply) => {
    try {
      const response = await getBooksById(fastify.db, request.params.id)
      if (!response) {
        return reply.code(404).send({ error: 'Book not found'})
      }
      return reply.send(response)
    } catch (error) {
      request.log.error(error)
      return reply.code(500).send({ error: 'Unable to retrieve book information'})
    }
  })
}

export default bookByIdRoute
