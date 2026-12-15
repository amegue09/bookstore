import type { FastifyPluginAsync } from 'fastify'
import { getBookCoverById } from '../../../../../db/helpers/cover.js'

interface RouteParams {
  id: string;
}

const bookCoverRoute: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: RouteParams }>('/books/:id/cover', async (request, reply) => {
    try {
      const response = await getBookCoverById(fastify.db, request.params.id)
      if (!response) {
        return reply.code(404).send({ error: 'Book cover not found'})
      }
      return reply.type('image/png').send(response.cover_img)
    } catch (error) {
      request.log.error(error)
      return reply.code(500).send({ error: 'Unable to retreive book cover'})
    }
  })
}

export default bookCoverRoute